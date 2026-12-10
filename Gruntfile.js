module.exports = function (grunt) {
  'use strict';

  grunt.initConfig({
    // Компиляция LESS в CSS
    less: {
      development: {
        options: {
          compress: false
        },
        files: {
          'style.css': 'less/style.less'
        }
      }
    },

    // Локальный сервер с live-reload
    connect: {
      server: {
        options: {
          port: 8000,
          hostname: 'localhost',
          base: '.',
          open: true,
          livereload: 35729
        }
      }
    },

    // Отслеживание изменений и перезагрузка страницы
    watch: {
      options: {
        livereload: 35729
      },
      styles: {
        files: ['less/**/*.less'],
        tasks: ['less']
      },
      html: {
        files: ['index.html']
      }
    }
  });

  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-contrib-connect');

  // Задача по умолчанию: компиляция -> сервер -> слежение
  grunt.registerTask('default', ['less', 'connect', 'watch']);
};
